"use client";

import { FormEvent, useState } from "react";
import { LoaderCircle, Plus, Save, Trash2 } from "lucide-react";
import { useAddresses, useCreateAddress, useDeleteAddress, useUpdateAddress } from "@/hooks/useOrders";
import type { Address, ApiError } from "@/types";

const emptyAddress: Address = {
  fullName: "",
  mobile: "",
  province: "",
  city: "",
  addressLine: "",
  postalCode: ""
};

export function ApiCrudExamples() {
  const addressesQuery = useAddresses();
  const createAddress = useCreateAddress();
  const updateAddress = useUpdateAddress();
  const deleteAddress = useDeleteAddress();
  const [form, setForm] = useState<Address>(emptyAddress);
  const error = (addressesQuery.error ?? createAddress.error ?? updateAddress.error ?? deleteAddress.error) as ApiError | null;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    createAddress.mutate(form, {
      onSuccess: () => {
        setForm(emptyAddress);
      }
    });
  }

  return (
    <section className="content-card" aria-labelledby="api-crud-title">
      <h2 id="api-crud-title">Address CRUD</h2>

      <form className="form-stack" onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="crudFullName">Full name</label>
          <input id="crudFullName" value={form.fullName} onChange={(event) => setForm({ ...form, fullName: event.target.value })} required />
        </div>
        <div className="input-group">
          <label htmlFor="crudMobile">Mobile</label>
          <input id="crudMobile" value={form.mobile} onChange={(event) => setForm({ ...form, mobile: event.target.value })} required />
        </div>
        <div className="input-group">
          <label htmlFor="crudProvince">Province</label>
          <input id="crudProvince" value={form.province} onChange={(event) => setForm({ ...form, province: event.target.value })} required />
        </div>
        <div className="input-group">
          <label htmlFor="crudCity">City</label>
          <input id="crudCity" value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} required />
        </div>
        <div className="input-group">
          <label htmlFor="crudAddress">Address</label>
          <textarea id="crudAddress" value={form.addressLine} onChange={(event) => setForm({ ...form, addressLine: event.target.value })} required />
        </div>
        <div className="input-group">
          <label htmlFor="crudPostalCode">Postal code</label>
          <input id="crudPostalCode" value={form.postalCode} onChange={(event) => setForm({ ...form, postalCode: event.target.value })} />
        </div>

        {error ? <p className="error-message">{error.message}</p> : null}
        {createAddress.isSuccess ? <p className="success-message">Address created successfully.</p> : null}

        <button className="btn" type="submit" disabled={createAddress.isPending}>
          {createAddress.isPending ? <LoaderCircle size={18} aria-hidden /> : <Plus size={18} aria-hidden />}
          Create
        </button>
      </form>

      {addressesQuery.isPending ? (
        <div className="empty-state">
          <LoaderCircle size={22} aria-hidden />
          Loading addresses...
        </div>
      ) : null}

      {addressesQuery.data?.length === 0 ? <div className="empty-state">No saved addresses yet.</div> : null}

      {addressesQuery.data?.map((address) => (
        <article key={address.id} className="form-stack">
          <strong>{address.fullName}</strong>
          <span>{address.city}</span>
          <button
            className="btn secondary"
            type="button"
            disabled={!address.id || updateAddress.isPending}
            onClick={() => address.id && updateAddress.mutate({ id: address.id, address: { isDefault: true } })}
          >
            <Save size={18} aria-hidden />
            Set default
          </button>
          <button
            className="btn danger"
            type="button"
            disabled={!address.id || deleteAddress.isPending}
            onClick={() => address.id && deleteAddress.mutate(address.id)}
          >
            <Trash2 size={18} aria-hidden />
            Delete
          </button>
        </article>
      ))}
    </section>
  );
}
